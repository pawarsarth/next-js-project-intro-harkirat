import axios from "axios"

export default async function Blogpost({params}:any)
{
    const postId=(await params).blogid
    const response=await axios.get("")// make here the get request here  instead of using any api version 
    const data=response.data;


    return <div>
        welcome user here {postId}
    </div>
}