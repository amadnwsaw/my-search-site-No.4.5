function search() {
  const query = document.getElementById("search").value;
  const resultDiv = document.getElementById("result");

  if (!query) {
    resultDiv.innerText = "請輸入搜尋關鍵字";
    return;
  }

  resultDiv.innerText = `你剛剛搜尋的是：「${query}」`;
}
