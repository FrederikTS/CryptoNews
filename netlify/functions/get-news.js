// Fil: netlify/functions/get-news.js

const NEWS_API_KEY = process.env.NEWS_API_KEY;

exports.handler = async function(event, context) {
    const NEWS_API_URL = `https://newsapi.org/v2/everything?q=(bitcoin%20OR%20cryptocurrency)%20AND%20(finance%20OR%20"us%20politics"%20OR%20stocks%20OR%20fed%20OR%20inflation)&language=en&sortBy=publishedAt&pageSize=23&apiKey=${NEWS_API_KEY}`;
    
    try {
        // Bemærk: 'fetch' er indbygget i Netlify Functions, så intet behov for import
        const response = await fetch(NEWS_API_URL);
        const data = await response.json();

        return {
            statusCode: 200,
            body: JSON.stringify(data)
        };
    } catch (error) {
        console.error("Fejl under hentning fra NewsAPI:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to fetch news from NewsAPI' })
        };
    }
};