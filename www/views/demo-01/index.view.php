<?php require path_to('views/partials/head.partial.php') ?>


<h1>It's <span id="current-day"></span>!</h1>
<div class="special">
    <p data-weight="30" data-colour="red">
        A p with data attributes inside a div.
    </p>
    <p class="special">A p sibling with a <a href="#">link</a></p>
    <img
        class="smaller"
        src="https://upload.wikimedia.org/wikipedia/en/4/4e/Stop_making_sense_poster_original.jpg"
        alt="Stop Making Sense" />
</div>
<div id="more-special">
    <ol>
        <li class="listy feature">one</li>
        <li class="misty listy"><span>two</span></li>
        <li class="listy feature special">three</li>
    </ol>
</div>


<?php require path_to('views/partials/foot.partial.php') ?>