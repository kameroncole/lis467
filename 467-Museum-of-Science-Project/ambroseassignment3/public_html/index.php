<?php require_once( "snippets/header.php" ); ?>

<div class="container">
    <div class="row" id="top_row">
        <div class="col-12 col-md col-sm">
            <div id="greetings">
                <h1>Museum of Science</h1>
                <button onclick="updateText()" class="btn btn-primary my-2 my-sm-0" id="rand_site" type="submit">Random Exhibit</button>
            </div>
        </div>
        <div class="col-12 col-md col-sm">
            <div id="llm_search">
                <h1>Ask LLM</h1>
                <div id="radios">
                    <input type="radio" name="visitor_type" value="students"> Students
                    <input type="radio" name="visitor_type" value="parents"> Parents
                    <input type="radio" name="visitor_type" value="educators"> Educators
                </div>
                <input class="mr-sm-2" type="text" placeholder="Search">
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-12 col-md col-sm">
            <h1 id="upcom_exhbt">Current and Upcoming Exhibits</h1>
            <div id="TubularCarousel" class="carousel slide" data-ride="carousel">
                <div class="carousel-inner" role="listbox">
                    <div class="carousel-item active">
                        <img class="d-block img-fluid carouselImage" src="images/winter_trains.png" alt="Winter train exhibit">
                        <div class="carousel-caption">
                            <a href="https://www.mos.org/visit/exhibits/all-aboard-trains-science-park" target="_blank" class="carousel_link">All Aboard! Trains at Science Park</a>
                        </div>
                    </div>

                    <div class="carousel-item">
                        <img class="d-block img-fluid carouselImage" src="images/trex_statue.png" alt="T. rex statue">
                        <div class="carousel-caption">
                            <a href="https://www.mos.org/visit/exhibits/dinosaurs-modeling-mesozoic" target="_blank" class="carousel_link">Dinosaurs: Modeling the Mesozoic</a>
                        </div>
                    </div>

                    <div class="carousel-item">
                        <img class="d-block img-fluid carouselImage" src="images/ne_nature.png" alt="New England bear exhibit">
                        <div class="carousel-caption">
                            <a href="https://www.mos.org/visit/exhibits/new-england-habitats" target="_blank" class="carousel_link">New England Habitats</a>
                        </div>
                    </div>

                    <div class="carousel-item">
                        <img class="d-block img-fluid carouselImage" src="images/innovate_earth.png" alt="Museumgoers interacting with climate-based exhibits">
                        <div class="carousel-caption">
                            <a href="https://www.mos.org/visit/exhibits/innovation-earth" target="_blank" class="carousel_link">Innovation: Earth</a>
                        </div>
                    </div>

                    <div class="carousel-item">
                        <img class="d-block img-fluid carouselImage" src="images/cosmic_light.png" alt="Museumgoers interacting with space-based exhibits">
                        <div class="carousel-caption">
                            <a href="https://www.mos.org/visit/exhibits/cosmic-light" target="_blank" class="carousel_link">Cosmic Light</a>
                        </div>
                    </div>    
                </div>
            </div>
            <div>
                <a class="carousel-control-prev" href="#TubularCarousel" role="button" data-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="sr-only">Previous</span>
                </a>
                <a class="carousel-control-next" href="#TubularCarousel" role="button" data-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="sr-only">Next</span>
                </a>
            </div>
        </div>
    </div>
    <div class="row" id="bottom_row">
        <div class="col-12 col-md col-sm">
            <div id="calendar">
                <img id="cal_image" src="images/mos_calendar.png" alt="MOS December Schedule">
            </div>
        </div>
        <div class="col-12 col-md col-sm">
            <div id="cal_events">
                <h1>Upcoming Events</h1>
                <ol>
                    <li>December 8th, 9:30 AM - 4:00 PM: GE Vernova's Innovators Play Land</li>
                    <li>December 12th - 13th, 10:00 AM - 4:00 PM: Computer Science Education Weekend 2026</li>
                    <li>December 30th, 5:45 PM - 7:15 PM: Access Off Hours</li>
                </ol>
                <p>Current Date: <span id="showDate"></span></p>
            </div>
        </div>
    </div>
</div>

<?php require_once( "snippets/footer.php" ); ?>