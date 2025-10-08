<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Titan    </title>
    
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="CSS/website.css">
    <link rel="stylesheet" href="CSS/clients.css">
</head>
<body>
    <!-- Cursor Effects -->
    <div id="cursor-trail"></div>

    <!-- Floating Background Shapes -->
    <div class="floating-shapes" id="floating-shapes"></div>

    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top" id = >
        <div class="container">
             <?php include 'frontend_content/navbar.php' ?>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero" id="home">
         <?php include 'frontend_content/home.php' ?>
    </section>

    <!-- Services Section -->
    <section id="services">
        <?php include 'frontend_content/services.php' ?>
    </section>

    <!-- Clients Section -->
    <section id="clients">
        <?php include 'frontend_content/clients.php' ?>
    </section>

    <!-- About Section -->
    <section id="about" class = "about">
         <?php include 'frontend_content/about.php' ?>
    </section>

    <!-- Stats Section -->
    <section class="stats">
        <?php include 'frontend_content/stats.php' ?>
    </section>

    <!-- Contact Section -->
    <section id="contact">
        <?php include 'frontend_content/contact.php' ?>
    </section>

    <!-- Footer -->
    <footer id="footer">
         <?php include 'frontend_content/footer.php' ?>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="JS/website.js"></script>
    <script src="JS/clients.js"></script>
</body>
</html>