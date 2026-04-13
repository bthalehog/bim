<script>
    let name = 'world';
    let count = 0;
    
    function increment() {
        count += 1;
    }
</script>

<main>
    <h1>Hello {name}!</h1>
    <p>Count: {count}</p>
    <button on:click={increment}>Increment</button>
</main>

<style>
    main {
        text-align: center;
        padding: 1em;
        max-width: 240px;
        margin: 0 auto;
    }
</style>
