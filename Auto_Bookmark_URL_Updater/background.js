chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // 当 URL 发生变化且加载完成时
  if (changeInfo.status === 'complete' && tab.url) {
    const targetUrlRoot = "https://kaisery.github.io/trpl-zh-cn";
    
    if (tab.url.startsWith(targetUrlRoot)) {
      // 查找包含该根地址的所有书签
      chrome.bookmarks.search({ query: targetUrlRoot }, (results) => {
        results.forEach((bookmark) => {
          // 确保只修改匹配的书签，避免误伤
          if (bookmark.url && bookmark.url.includes(targetUrlRoot)) {
            chrome.bookmarks.update(bookmark.id, { url: tab.url });
            console.log("书签已更新为:", tab.url);
          }
        });
      });
    }
  }
});

