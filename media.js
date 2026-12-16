'use strict';
// 图片单独存入 IndexedDB，避免把图片塞进 localStorage 挤占评价的空间。
window.FoodMedia = (() => {
  let database;
  function open() {
    if (!database) database = new Promise((resolve, reject) => {
      const request = indexedDB.open('ujn-food-guide-media-v1', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('images');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(new Error('无法打开图片存储，请检查浏览器存储权限。'));
      request.onblocked = () => reject(new Error('图片存储暂不可用，请关闭其他页面后重试。'));
    }).catch(error => { database = null; throw error; });
    return database;
  }
  async function transact(mode, operation) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('images', mode);
      const request = operation(transaction.objectStore('images'));
      let result;
      request.onsuccess = () => { result = request.result; };
      transaction.oncomplete = () => resolve(result);
      transaction.onerror = transaction.onabort = () => reject(new Error('图片保存失败，请检查浏览器存储空间后重试。'));
    });
  }
  async function prepare(file) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('请选择 JPG、PNG 或 WebP 图片。');
    if (file.size > 10 * 1024 * 1024) throw new Error('图片不能超过 10 MB，请选择较小的图片。');
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode().catch(() => { throw new Error('无法读取这张图片，请重新选择。'); });
      const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('当前浏览器无法处理图片，请更换浏览器后重试。');
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.84));
      if (!blob) throw new Error('图片处理失败，请重新选择。');
      return blob;
    } finally { URL.revokeObjectURL(url); }
  }
  return {
    prepare,
    get: id => transact('readonly', store => store.get(id)),
    save: (id, blob) => transact('readwrite', store => store.put(blob, id)),
    remove: id => transact('readwrite', store => store.delete(id))
  };
})();
