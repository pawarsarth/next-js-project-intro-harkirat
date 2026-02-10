export default async  function Blog123({params}:any)
{
            const postId=(await params).blogid  // here it will going to be array 
    return(
        <div>
            array <br />
                {postId}
        </div>
    )
}