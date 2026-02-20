import { useEffect, useState } from 'react'
import './App.css'
import {getPosts,createPost,updatePost,deletePost} from './services/api'
import PostForm from './components/PostForm';
import PostList from './components/PostList';
function App() {
  const [posts,setPosts]=useState([]);
  const [loading,setLoading]=useState(false);
  const [editingpost,setEditingPost]=useState(null);

  

  async function fetchPosts(){
    setLoading(true);
    try{
      const data=await getPosts();
      setPosts(data.slice(0,5));
    }catch(error){
      console.log(error)
    }
    setLoading(false);
  }

  useEffect(()=>{
       fetchPosts();
  },[]);

  async function handelCreate(post){
    setLoading(true);
    try{
      const data=await createPost(post);
      setPosts([...posts,data])
    }catch(error){
      console.log(error)
    }
    setLoading(false);
  }

  async function handelUpdate(post){
    setLoading(true);
    try{
      const data=await updatePost(post);
      const updatedata=posts.map((p)=>(p.id===data.id?data:p))
      setPosts(updatedata);
    }catch(error){
      console.log(error)
    }
    setLoading(false);
    setEditingPost(null);
  }

  async function handelDelete(id){
    setLoading(true);
    try{
      const data=await deletePost(id);
      const updateDelete=posts.filter((p)=>(p.id!==data))
      setPosts(updateDelete)
    }catch(error){
      console.log(error)
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Blog Dashboard
      </h1>
      <h2>Posts:{posts.length}</h2>
      <PostForm
        onCreate={handelCreate}
        onUpdate={handelUpdate}
        editingPost={editingpost}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <PostList
          posts={posts}
          onDelete={handelDelete}
          onEdit={setEditingPost}
        />
      )}
    </div>
  );
}

export default App
