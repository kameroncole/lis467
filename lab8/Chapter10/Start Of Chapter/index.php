<?php require_once( "SNIPPETS/HEADER.php" ); ?>
<div class="row">
	<div class="col-12">
		<form>
	    	<div class="row">
				<div class="col-12">
					<label for="postDescription">Post here...</label>
					<textarea class="form-control" id="postDescription" rows="5"></textarea>
				</div>

				<div class="col-12" id="PostButtonContainer">
					<button type="submit" class="btn btn-success col-12">Share To The World</button>
				</div>
	    	</div>
	  	</form>
	</div>
</div>
<div class="row">
	<div class="col-12 postContainer">
		<div class="card">
		  	<div class="card-block">
		  		<div class="media">
			  		<img class="d-flex mr-3 postThumbnail" src="Images/Team/Thumbnails/Thumbnail.png" alt="Post thumbnail">
                    <div class="media-body">
    					<h5 class="mt-0">Meter Maid</h5>
    <i>1st Doomsday 2026</i>
    <div class="postMainBody">
    						Please note they have implanted a microchip under your right ear, which send and receives signals from the big house. Your thoughts are not your own, so you needn't worry about AI being the big problem.
    					</div>
				</div>
		  	</div>

		</div>
	</div>
</div>

<?php require_once( "SNIPPETS/FOOTER.php" ); ?>