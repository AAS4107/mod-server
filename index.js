const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Aktif oyuncuları ve son sinyal gönderme zamanlarını tutan liste
// { "aas4107": 1717382910000, "mert": 1717382915000 }
let onlinePlayers = {};

app.use(express.json());

// 1. Oyuna giren kişinin "Ben buradayım" sinyali (Her 30 saniyede bir mod buraya istek atacak)
app.post('/ping', (req, res) => {
    const { username } = req.query;
    if (!username) {
        return res.status(400).send("Username eksik!");
    }
    
    // Oyuncunun adını küçük harfe çevirip son görülme zamanını kaydet
    onlinePlayers[username.toLowerCase().trim()] = Date.now();
    res.send({ status: "success", message: `${username} aktif.` });
});

// 2. Modun içindeki menünün çekeceği "Aktif Oyuncular Listesi"
app.get('/online', (req, res) => {
    const now = Date.now();
    
    // Son 45 saniye içinde sinyal (ping) göndermeyenleri "çevrimdışı" say ve temizle
    Object.keys(onlinePlayers).forEach(username => {
        if (now - onlinePlayers[username] > 45000) {
            delete onlinePlayers[username];
        }
    });
    
    // Geriye kalan aktif oyuncuların isim listesini döndür
    res.json(Object.keys(onlinePlayers));
});

app.listen(PORT, () => {
    console.log(`Mod sunucusu ${PORT} portunda tamamen ücretsiz şekilde aktif!`);
});