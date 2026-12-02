/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function (s, pairs) {
    const adj = buildList(pairs)

    const visited = new Set([])
    let result = s.split("")

    for (let key in adj) {
        if (!visited.has(key)) {
            const indexes = []
            function dfs(node) {
                visited.add(node)
                indexes.push(Number(node))

                for (let neighbor of adj[node]) {
                    neighbor = neighbor.toString()
                    if (!visited.has(neighbor)) {
                        dfs(neighbor)
                    }
                }
            }

            dfs(key)

            indexes.sort((a, b) => a - b)
            const characters = indexes
                .map(index => s[index])
                .sort()

            for (let i = 0; i < indexes.length; i++) {
                result[indexes[i]] = characters[i]
            }
        }
    }

    return result.join("")
};

function buildList(pairs) {
    const graph = {}

    for (let pair of pairs) {
        const [a, b] = pair

        if (!(a in graph)) graph[a] = []
        if (!(b in graph)) graph[b] = []

        graph[b].push(a)
        graph[a].push(b)
    }

    return graph
}