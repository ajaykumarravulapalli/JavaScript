//APi calling with Async/Await

const getDetails = async () => {
  //  request data gathering logic
  let userId = document.getElementById("userid").value;
  let para = document.getElementById("simple");
  let result = document.getElementById("sample");
  para.style.display = "block";

  if (userId == "") {
    alert("please enter userId");
  }
  // Business Logic
  try {
    const [userResult, postResult] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`), //String interpulation using backTicks
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`), // ? == queryString to bind and find matchings
    ]);

    const userData = await userResult.json();
    const postData = await postResult.json();

    para.style.display = "none";

    result.innerHTML = `
    <h2>${userData.name}</h2>
    <p>${userData.email}</p>
    <h2>Posts:</h2>
   <ul>
   ${postData.map((item) => `<li>${item.title}</li>`)}</ul>
    `;
    //Promises.all method
  } catch (error) {
    //  console.log(error);
    result.innerHTML = "<h3>Something went Wrong</h3>";
  }
};
