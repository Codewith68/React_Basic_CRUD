const url=`https://jsonplaceholder.typicode.com/posts`


//get

const getPosts=async()=>{
    try{
        const response=await fetch(url)
        const data=await response.json()
        return data;
    }catch(error){
        console.log(error)
    }
}

// create

const createPost=async(post)=>{
    try{
        const response=await fetch(url,{
            method:'POST',
            body:JSON.stringify(post),
            headers:{
                'Content-Type':'application/json'
            }
        })
        const data=await response.json()
        return data;
    }catch(error){
        console.log(error)
    }
}

// update   
const updatePost=async(post)=>{
    try{
        const response=await fetch(`${url}/${post.id}`,{
            method:'PUT',   
            body:JSON.stringify(post),
            headers:{
                'Content-Type':'application/json'
            }
        })
        const data=await response.json()
        return data;
    }catch(error){
        console.log(error)
    }
}

// delete
// DELETE
const deletePost = async (id) => {
  try {
    const res = await fetch(`${url}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      throw new Error("Delete failed");
    }
    return id;
  } catch (error) {
    console.error("DELETE Error:", error);
    throw error;
  }
};

export {getPosts,createPost,updatePost,deletePost}