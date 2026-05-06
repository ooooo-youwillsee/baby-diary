const DB_NAME = "baby-diary-local";
const DB_VERSION = 1;

export const stores = {
  records: "records",
  media: "media",
  meta: "meta"
};

let database;

export function openDatabase() {
  if (database) {
    return Promise.resolve(database);
  }

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(stores.records)) {
        db.createObjectStore(stores.records, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(stores.media)) {
        db.createObjectStore(stores.media, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(stores.meta)) {
        db.createObjectStore(stores.meta, { keyPath: "key" });
      }
    };

    request.onsuccess = () => {
      database = request.result;
      resolve(database);
    };
    request.onerror = () => reject(request.error);
  });
}

function objectStore(name, mode = "readonly") {
  return database.transaction(name, mode).objectStore(name);
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getAll(name) {
  await openDatabase();
  return requestToPromise(objectStore(name).getAll());
}

export async function getItem(name, id) {
  await openDatabase();
  return requestToPromise(objectStore(name).get(id));
}

export async function putItem(name, item) {
  await openDatabase();
  return requestToPromise(objectStore(name, "readwrite").put(item));
}

export async function deleteItem(name, id) {
  await openDatabase();
  return requestToPromise(objectStore(name, "readwrite").delete(id));
}

export async function clearStore(name) {
  await openDatabase();
  return requestToPromise(objectStore(name, "readwrite").clear());
}
