<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/styles/main.css">
    <?php if (isset($styles)): ?>
        <?php foreach ($styles as $style): ?>
            <link rel="stylesheet" href="/styles/<?= $style ?>.css">
        <?php endforeach ?>
    <?php endif ?>
    <?php if (isset($script)): ?>
        <script type="module" src="/js/<?= $script ?>"></script>
    <?php endif ?>

    <title><?= $page_title ?></title>
</head>

<body>
    <a href="/"><?= url_path_matches("/") ? "" : '🏠 Home' ?></a>
    <div class="container">