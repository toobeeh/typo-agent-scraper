
export async function searxngProxy(query: string) {

    const url = `http://searxng:8080/search?q=${encodeURI(query)}&categories=images&language=auto&format=json`;
    const response = await fetch(url);
    const data = await response.json();

    // extract image urls from data
    const images = data.results.map((result: any) => result.img_src);
    return images;
}
