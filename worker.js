// self.onmessage = function (e) {
//   const data = e.data;
//   if (data && data.type === "FETCH_DATA") {
//     fetchData(data.url);
//   }
// };

// async function fetchData(url) {
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
//     const data = await response.json();
//     self.postMessage({ type: "DATA_FETCHED", data });
//   } catch (error) {
//     self.postMessage({ type: "ERROR", error: error.message });
//   }
// }

self.onmessage = function (e) {
  const data = e.data;
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += i;
  }
  self.postMessage({ type: "DATA_FETCHED", data: result + " " + data });
};
