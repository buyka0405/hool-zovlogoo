<!DOCTYPE html>
<html lang="mn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Food System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h2>🥗 Smart Food</h2>
        <nav>
            <a href="#home">Нүүр</a>
            <a href="#form">Зөвлөгөө авах</a>
            <a href="#result">Хоолны санал</a>
        </nav>
    </header>

    <section id="home" class="hero">
        <h1>Эрүүл хооллолт – Эрүүл амьдрал</h1>
        <p>Танд тохирсон хоолны зөвлөгөөг аваарай.</p>
        <a href="#form" class="btn">Эхлэх</a>
    </section>

    <section id="form" class="container">
        <h2>Хувийн мэдээлэл</h2>

        <label>Нас</label>
        <input type="number" id="age" placeholder="Насаа оруулна уу">

        <label>Жин (кг)</label>
        <input type="number" id="weight" placeholder="Жингээ оруулна уу">

        <label>Өндөр (см)</label>
        <input type="number" id="height" placeholder="Өндрөө оруулна уу">

        <label>Таны зорилго</label>
        <select id="goal">
            <option value="lose">Жин хасах</option>
            <option value="gain">Жин нэмэх</option>
            <option value="maintain">Жингээ барих</option>
        </select>

        <label>Хоолны төрөл</label>
        <select id="food">
            <option value="meat">Махтай хоол</option>
            <option value="vegetarian">Цагаан хоол</option>
        </select>

        <button onclick="recommend()">Зөвлөгөө авах</button>
    </section>

    <section id="result" class="container">
        <h2>Таны хоолны зөвлөмж</h2>
        <div id="output">
            Мэдээллээ оруулсны дараа зөвлөмж гарна.
        </div>
    </section>

    <footer>
        <p>© 2026 Smart Food Recommendation System</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>