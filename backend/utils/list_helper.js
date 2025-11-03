const _ = require("lodash");

const dummy = (blogs) => {
    return Array.isArray(blogs) ? 1 : 0;
}

const totalLikes = (blogs) => {
    const reduce = (total, item) => {
        return total + item.likes;
    }
    return blogs.reduce(reduce, 0);
}

const favoriteBlog = (blogs) => {
    if (blogs.length === 0) {
        return {};
    }
    let mostLikeBlog = blogs.reduce((max, blog) => blog.likes > max.likes ? blog : max)
        ;
    return mostLikeBlog;
}

const mostBlogs = (blogs) => {
    if (blogs.length === 0) return {};

    const grouped = _.countBy(blogs, "author");

    const topAuthor = _.maxBy(Object.entries(grouped),
        ([, count]) => count
    );

    const [author, countBlogs] = topAuthor;

    return {
        author,
        blogs: countBlogs
    };
}

const mostLikes = (blogs) => {
    if (blogs.length === 0) return {};

    const grouped = _.groupBy(blogs, "author");

    const authors = Object.entries(grouped).map(([author, blogsOfAuthor]) => ({
        author,
        likes: _.sumBy(blogsOfAuthor, "likes")
    }))

    return _.maxBy(authors, "likes");
}

module.exports = {
    dummy,
    totalLikes,
    favoriteBlog,
    mostBlogs,
    mostLikes
}