module.exports = {
  list: async function (req, res) {
  const posts = await Blog.find().sort('createdAt DESC');
  return res.view('pages/blog', { posts });
  },

  create: async function (req, res) {
    const { title, text } = req.allParams();
    try {
      await Blog.create({ title: title, text: text });
    } catch (err) {
      return res.badRequest(err.message);
    }
    return res.redirect('/blog');
  },

  edit: async function (req, res) {
    const post = await Blog.findOne({ id: req.param('id') });
    if (!post) return res.notFound();
    return res.view('pages/edit-post', { post });
  },

  update: async function (req, res) {
    const { title, text } = req.allParams();
    try {
      const post = await Blog.updateOne({ id: req.param('id') }).set({ title, text });
      if (!post) return res.notFound();
    } catch (err) {
      return res.badRequest(err.message);
    }
    return res.redirect('/blog');
  },

  delete: async function (req, res) {
    const id = req.param('id');
    if (!id) return res.badRequest('Missing post id');

    await Blog.destroyOne({ id });
    return res.redirect('/blog');
  }
};