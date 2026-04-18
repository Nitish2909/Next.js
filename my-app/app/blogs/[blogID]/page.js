
const Blog = async({params}) => {

    const {blogID} = await params;
  return (
    <div>
      <h1>Blog {blogID}</h1>
    </div>
  )
}

export default Blog
