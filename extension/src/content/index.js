// Mirox Content Script — Open Source
// Two features only: Reply AI + Quote AI
// No login, no tracking, no external servers

(function() {
  'use strict';

  const replyCache = new Map();

  // Icons
  const icons = {
    zap: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    check: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
    loader: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mirox-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>`,
    quote: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  };

  // Send message to background
  function sendMessage(type, payload = {}) {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type, payload }, response => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else if (response?.error) {
          reject(new Error(response.error));
        } else {
          resolve(response);
        }
      });
    });
  }

  // Toast notification
  function showToast(message, type = 'success') {
    document.querySelector('.mirox-toast')?.remove();
    const toast = document.createElement('div');
    toast.className = `mirox-toast mirox-toast-${type}`;
    toast.innerHTML = `${type === 'success' ? icons.check : icons.zap}<span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }

  // Extract tweet data from article element
  function extractTweetData(article) {
    try {
      const tweetTextEl = article.querySelector('[data-testid="tweetText"]');
      const tweetText = tweetTextEl?.textContent || '';
      const userLink = article.querySelector('a[href^="/"][role="link"]');
      const handle = userLink?.getAttribute('href')?.slice(1)?.split('/')?.[0] || '';
      const timeLink = article.querySelector('a[href*="/status/"] time')?.parentElement;
      const tweetUrl = timeLink?.getAttribute('href') || '';
      const tweetId = tweetUrl?.split('/status/')?.[1]?.split('?')?.[0] || '';

      // Detect quoted tweet
      let quotedTweet = null;
      const allTweetTexts = article.querySelectorAll('[data-testid="tweetText"]');
      if (allTweetTexts.length > 1) {
        const quoteText = allTweetTexts[1]?.textContent || '';
        if (quoteText && quoteText !== tweetText) {
          quotedTweet = { text: quoteText, author: 'Quoted' };
        }
      }

      return { tweetText, handle, tweetId, quotedTweet };
    } catch (e) {
      return null;
    }
  }

  // Build context string from thread replies
  function buildFullContext(tweetData, article) {
    let context = `Main tweet by @${tweetData.handle}:\n"${tweetData.tweetText}"`;

    if (tweetData.quotedTweet) {
      context += `\n\nQuoted tweet:\n"${tweetData.quotedTweet.text}"`;
    }

    // Grab up to 3 visible replies for context
    const allArticles = Array.from(document.querySelectorAll('article'));
    const articleIndex = allArticles.indexOf(article);
    if (articleIndex >= 0) {
      const replies = allArticles.slice(articleIndex + 1, articleIndex + 4);
      const replyTexts = replies
        .map(a => a.querySelector('[data-testid="tweetText"]')?.textContent)
        .filter(Boolean)
        .slice(0, 3);

      if (replyTexts.length > 0) {
        context += `\n\nTop replies:\n` + replyTexts.map(t => `- "${t}"`).join('\n');
      }
    }

    return context;
  }

  // Insert text into reply composer
  function insertReply(text, article) {
    const replyBtn = article.querySelector('[data-testid="reply"]');
    if (replyBtn) {
      replyBtn.click();
      setTimeout(() => {
        const composer = document.querySelector('[data-testid="tweetTextarea_0"]');
        if (composer) {
          composer.focus();
          document.execCommand('insertText', false, text);
          composer.dispatchEvent(new Event('input', { bubbles: true }));
          showToast('Inserted! Hit post ↗');
        } else {
          navigator.clipboard.writeText(text);
          showToast('Copied to clipboard!');
        }
      }, 500);
    } else {
      navigator.clipboard.writeText(text);
      showToast('Copied to clipboard!');
    }
  }

  // Insert text into quote composer
  function insertQuote(text, article) {
    const retweetBtn = article.querySelector('[data-testid="retweet"]');
    if (retweetBtn) {
      retweetBtn.click();
      setTimeout(() => {
        const quoteOption = Array.from(document.querySelectorAll('[role="menuitem"]'))
          .find(el => el.textContent.toLowerCase().includes('quote'));
        if (quoteOption) {
          quoteOption.click();
          setTimeout(() => {
            const composer = document.querySelector('[data-testid="tweetTextarea_0"]');
            if (composer) {
              composer.focus();
              document.execCommand('insertText', false, text);
              composer.dispatchEvent(new Event('input', { bubbles: true }));
              showToast('Quote ready! Hit post ↗');
            } else {
              navigator.clipboard.writeText(text);
              showToast('Copied to clipboard!');
            }
          }, 500);
        } else {
          navigator.clipboard.writeText(text);
          showToast('Copied to clipboard!');
        }
      }, 300);
    } else {
      navigator.clipboard.writeText(text);
      showToast('Copied to clipboard!');
    }
  }

  // Create Mirox buttons on a tweet
  function createMiroxUI(article, tweetData) {
    if (article.querySelector('.mirox-bar') || !tweetData?.tweetId) return;
    article.dataset.miroxId = tweetData.tweetId;

    const bar = document.createElement('div');
    bar.className = 'mirox-bar';

    // — REPLY button
    const replyBtn = document.createElement('button');
    replyBtn.className = 'mirox-btn-action mirox-btn-reply';
    replyBtn.innerHTML = `${icons.zap}<span>Reply</span>`;
    replyBtn.title = 'Generate AI reply';
    replyBtn.onclick = async (e) => {
      e.stopPropagation();
      e.preventDefault();
      replyBtn.disabled = true;
      replyBtn.innerHTML = `${icons.loader}<span>...</span>`;
      try {
        const fullContext = buildFullContext(tweetData, article);
        const res = await sendMessage('GENERATE', {
          type: 'reply',
          tweetText: tweetData.tweetText,
          fullContext,
          quotedTweet: tweetData.quotedTweet?.text || null,
          quotedAuthor: tweetData.quotedTweet?.author || null,
        });
        insertReply(res.text, article);
        showToast(`↑ Generated · ${res.count} total`);
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        replyBtn.disabled = false;
        replyBtn.innerHTML = `${icons.zap}<span>Reply</span>`;
      }
    };

    // — QUOTE button
    const quoteBtn = document.createElement('button');
    quoteBtn.className = 'mirox-btn-action mirox-btn-quote';
    quoteBtn.innerHTML = `${icons.quote}<span>Quote</span>`;
    quoteBtn.title = 'Generate AI quote tweet';
    quoteBtn.onclick = async (e) => {
      e.stopPropagation();
      e.preventDefault();
      quoteBtn.disabled = true;
      quoteBtn.innerHTML = `${icons.loader}<span>...</span>`;
      try {
        const fullContext = buildFullContext(tweetData, article);
        const res = await sendMessage('GENERATE', {
          type: 'quote',
          tweetText: tweetData.tweetText,
          fullContext,
          quotedTweet: tweetData.quotedTweet?.text || null,
          quotedAuthor: tweetData.quotedTweet?.author || null,
        });
        insertQuote(res.text, article);
        showToast(`↑ Generated · ${res.count} total`);
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        quoteBtn.disabled = false;
        quoteBtn.innerHTML = `${icons.quote}<span>Quote</span>`;
      }
    };

    bar.appendChild(replyBtn);
    bar.appendChild(quoteBtn);

    // Insert before the Twitter actions row
    const actionsRow = article.querySelector('[role="group"]');
    if (actionsRow && actionsRow.parentNode) {
      actionsRow.parentNode.insertBefore(bar, actionsRow);
    }
  }

  // Process new articles
  function processArticles() {
    document.querySelectorAll('article').forEach(article => {
      if (article.dataset.miroxId) return;
      const data = extractTweetData(article);
      if (data?.tweetId) createMiroxUI(article, data);
    });
  }

  // Observe DOM for new tweets
  const observer = new MutationObserver(() => processArticles());
  observer.observe(document.body, { childList: true, subtree: true });
  processArticles();

})();
