chrome.bookmarks.onCreated.addListener((id, bookmark) => {
  console.log('[Boomini] Bookmark created:', bookmark.title, bookmark.url);
});

chrome.bookmarks.onRemoved.addListener((id, removeInfo) => {
  console.log('[Boomini] Bookmark removed:', id);
});

chrome.bookmarks.onChanged.addListener((id, changeInfo) => {
  console.log('[Boomini] Bookmark changed:', changeInfo.title, changeInfo.url);
});

chrome.bookmarks.onMoved.addListener((id, moveInfo) => {
  console.log('[Boomini] Bookmark moved:', id);
});
