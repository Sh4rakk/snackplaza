import axios from 'axios'
import { route } from 'ziggy-js'

document.addEventListener('alpine:init', () => {
    Alpine.data('welcome', () => ({
        test: "joehoe",
        users: [],

        loadUsers() {
            axios.get(route('api.users.index'))
                .then(res => {
                    this.users = res.data
                })
        }
    }))
})
