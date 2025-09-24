const app = Vue.createApp({
  data() {
    return {
      showBooks: true,
      // title: 'The Final Empire',
      // author: 'Brandon Sanderson',
      // age: 45,
      // x: 0,
      // y: 0,
      books: [
        {
          title: 'The Name of the Wind',
          author: 'Patrick Rothfuss',
          age: 45,
          isFav: true,
          img: 'assets/1.jpg',
        },
        {
          title: 'The Way of Kings',
          author: 'Brandon Sanderson',
          age: 45,
          isFav: false,
          img: 'assets/2.jpg',
        },
        {
          title: 'The Final Empire',
          author: 'Brandon Sanderson',
          age: 45,
          isFav: true,
          img: 'assets/3.jpg',
        },
      ],
      url: 'https://netninja.dev',
    };
  },
  methods: {
    // changeTitle(title) {
    //   this.title = title;
    // },
    toggleShowBooks() {
      this.showBooks = !this.showBooks;
    },
    toggleFav(book) {
      book.isFav = !book.isFav;
    },

    // handleEvent(e, data) {
    //   console.log(e, e.type);
    //   if (data) {
    //     console.log(data);
    //   }
    // },
    // handleMouseMove(e) {
    //   this.x = e.offsetX;
    //}
    // handleEvent(e, data) {
    //   console.log(e, e.type);
    //   if (data) {
    //     console.log(data);
    //   }
    // },
    // handleMouseMove(e) {
    //   this.x = e.offsetX;
    //   this.y = e.offsetY;
    //   console.log(e.offsetX, e.offsetY);
    // },
  },
  computed: {
    filteredBooks() {
      return this.books.filter((book) => book.isFav);
    },
  },
});

app.mount('#app');
