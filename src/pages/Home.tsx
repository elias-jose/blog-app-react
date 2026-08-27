import BlogList from "../components/BlogList";
import useFetch from '../hooks/useFetch'
import type { Response } from '../types/blogTypes'


const Home = () => {
  const { data: blogs, isPending, error }: Response = useFetch("http://localhost:8000/blogs")

  return (
    <div className="home">
      { error && <div> {error} </div>}
      { isPending && <div>Loading...</div>}
      {blogs && <BlogList blogs={blogs} title="All blogs"/>  }
      { /* <BlogList blogs={blogs} title="All blogs" handleDelete={ handleDelete }/> */ }
      { /*<BlogList blogs={blogs.filter(blog => blog.author === 'Teste1')} title="Blogs 1"  /> */ }
    </div>
  )
}

export default Home
