import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Blog } from '../types/blogTypes'
//import { useHistory } from 'react-router-dom'

const Create = () => {
  const [title, setTitle] = useState<string>('')
  const [body, setBody] = useState<string>('')
  const [author, setAuthor] = useState<string>('Maria')
  const [isPending, setIsPending] = useState<boolean>(false)
  const navigate = useNavigate<void>()
  //const history = useHistory()

  const handleSubmit: void = (e) => {
    e.preventDefault()
    const blog: Blog = { title, body, author }

    setIsPending(true)

    fetch("http://localhost:8000/blogs", {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog)
    }).then(() => {
      setIsPending(false)
      navigate("/")
      //history.push('/')
      // history.go(-1) // -- Retorna - 1 (de acordo ao histórico do browser)
      // history.go(1) // --Avança 1
    })
  }

  return (
      <div className="create">
          <h2>Add a new blog</h2>
          <form onSubmit={ handleSubmit }>
              <div>
                  <label htmlFor="title">Title</label>
                  <input type="text" id="title" value={ title } onChange={(e) => setTitle(e.target.value) } placeholder="Title" required/>
              </div>
              <div>
                  <label htmlFor="body">Blog body</label>
                  <textarea id="body" value={ body } onChange={(e) => setBody(e.target.value) } required></textarea>
              </div>
              <div>
                  <label htmlFor="author">Author</label>
                  <select id="author" value={ author } onChange={(e) => setAuthor(e.target.value) } required>
                    <option value="Maria">Maria</option>
                    <option value="Mario">Mario</option>
                  </select>
              </div>
              <div>
                {!isPending && <button type="submit">Add blog</button>}
                {isPending && <button disabled>Adding blog...</button>}

              </div>
          </form>
      </div>
  );
}

export default Create;
