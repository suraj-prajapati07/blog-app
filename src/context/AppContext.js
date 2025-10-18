import { createContext, useState } from "react";
import { baseUrl } from "../baseUrl";
import { useNavigate } from "react-router-dom";
//1.create context.......
export const AppContext = createContext();

export default function AppContextProvider({children}){
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(null);
    const navigate = useNavigate();
    const[theme, setTheme] = useState('Dark');

    //fill data.....
    async function fetchBlogsPost(page=1, tag=null, category=null){
        setLoading(true);
        let url = `${baseUrl}?page=${page}`;
        if(tag){
            url += `&tag=${tag}`;
        }
        if(category){
            url += `&category=${category}`;
        }
        //API call
        try{
            const response = await fetch(url);
            const data = await response.json();
            //set data.......
            setPage(data.page);
            setTotalPages(data.totalPages);
            setPosts(data.posts);

        }
        catch(er){
            console.log('Data Fetching Error Occured');
            //reset data
            setPage(1);
            setTotalPages(null);
            setPosts([]);
        }
        setLoading(false);
    }

    //handle pages changes.....
    function pageChanger(newPage){
        //navigate to that page
        navigate({search: `?page=${newPage}`})
        //set new page to find data related to that page
        setPage(newPage);

    }

    const data = {
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,

        fetchBlogsPost,
        pageChanger,

    };

//2.provide contextt to the component.....
    return (
        <AppContext.Provider value={data} >
            {children}
        </AppContext.Provider>
    )
}