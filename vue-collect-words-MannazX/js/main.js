const app = Vue.createApp({
    data() {
        return {
            intro: 'Welcome to my Vue template',
            words: [],
            message: ""
        }
    },
    methods: {
        showWords(){
            for (let i = 0; i < this.words.length; i++) {
                this.message += this.words[i] + ", "
            }
        },
        saveWord() {
            this.words.push(this.newWord)
        },
        clearWords() {
            this.words = []
            this.message = ""
        }
    },
    computed: {
        myComputed() {
            return ''
        },
    }
})
