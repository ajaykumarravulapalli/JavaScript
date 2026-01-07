//API calling with Async/Await

const postInfo = async () => {
  try {
    const results = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await results.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
postInfo();
