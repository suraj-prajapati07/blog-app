import React from "react";
import { NavLink } from "react-router-dom";
function BlogDetails({post}){
    
    return (
        <div>
          <NavLink to={`/blog/${post.id}`}>
            <p className='font-bold hover:underline transition-all duration-300'>
                {post.title}
            </p>
          </NavLink>

          <p className='text-[13px]'>
            By <span className='italic'>{post.author}</span> on 
            <NavLink to={`/categories/${post.category.replaceAll(' ', "-")}`}>
                <span className='font-bold'>{post.category}</span>
            </NavLink>
          </p>

          <p className='text-[13px]'>
            Posted on <span>{post.date}</span>
          </p>
          <p className='text-sm mt-2'>{post.content}</p>
          <div className='flex flex-row gap-x-2'>
            {
              post.tags.map((tag,index)=>{
                return(
                    <NavLink key={index} to={`/tags/${tag.replaceAll(" ", "-")}`}>
                        <span className='text-[12px] text-blue-500 underline font-bold'>{`#${tag}`}
                        </span>
                    </NavLink>
                )
              })
            }
          </div>
        </div>
      )
}
export default BlogDetails;