import { useParams, useNavigate } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { type Response } from '../types/blogTypes'

const BlogDetail = () => {
    const { id } = useParams<number>()
    //const history = useHistory()
    const navigate = useNavigate()
    const { data: blog, isPending, error} : Response = useFetch("http://localhost:8000/blogs/" + id)

    const handleDelete = () => {
      fetch("http://localhost:8000/blogs/" + blog.id, { method: 'DELETE' })
        .then(() => {
          //history.push("/")
          navigate("/")
        })
    }

    return (
        <div className="blog-details">
            <h2>Blog detail</h2>
            { isPending && <div>Loading...</div>}
            { error && <div> { error } </div>}
            {blog && (
                <article>
                    <h3>{ blog.title }</h3>
                    <p>{ blog.author }</p>
                    <div>
                        { blog.body }
                    </div>
                    <button onClick={ handleDelete }>Delete</button>
                </article>
            ) }
        </div>
    )
}

export default BlogDetail
