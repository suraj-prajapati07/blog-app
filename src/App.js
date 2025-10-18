import React, { useContext, useEffect } from 'react';
import {Routes, Route, useSearchParams, useLocation} from 'react-router-dom';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import TagPage from './pages/TagPage';
import CategoryPage from './pages/CategoryPage';
import { AppContext } from './context/AppContext';

function App() {
  const {fetchBlogsPost} = useContext(AppContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();


  //Fetch data.
  useEffect(()=>{
    //I have to show data page, tags, category wise.........
    const page = searchParams.get('page') ?? 1;
    
    if(location.pathname.includes('tags')){
      //fetch tag related data like #AI, #web-development........
      const tag = location.pathname.split('/').at(-1).replaceAll("-", " ");
      fetchBlogsPost(Number(page), tag);
    }
    else if(location.pathname.includes('categories')){
      //fetch category related data........
      const category = location.pathname.split('/').at(-1).replaceAll("-", " ");
      fetchBlogsPost(Number(page), null, category);
    }
    else{
      //only page.....
      fetchBlogsPost(Number(page));
    }

  }, [location.pathname, location.search]);

  return (
    <Routes>
      <Route path='/' element = {<HomePage/>}/>
      <Route path='/blog/:blogId' element = {<BlogPage/>}/>
      <Route path='/tags/:tag' element = {<TagPage/>}/>
      <Route path='/categories/:category' element = {<CategoryPage/>}/>
    </Routes>
  ) 
}

export default App;
