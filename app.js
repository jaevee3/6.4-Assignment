function createBook(title, author,date) {
    return {
        title,
        author,
        date,
        getDescription() {
            return `${this.title} is a novel by ${this.author} released in ${this.date}.`;
        }
    };
}

const library = [
    createBook("Blood Meridian", "Cormac McCarthy", 1985),
    createBook("Catcher in the Rye", "J. D. Salinger", 1951),
    createBook("Neuromancer", "William Gibson", 1984)
];

library.forEach((item) => {
    console.log(item.getDescription());
});