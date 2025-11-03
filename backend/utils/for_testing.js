const reverse = (string) => {
    return string.split("").reverse().join("");
}

const average = (array) => {
    const reduce = (sum, it) => {
        return sum + it;
    }
    return array.length === 0
        ? 0
        : array.reduce(reduce, 0) / array.length;
}

module.exports = {
    average, reverse
}