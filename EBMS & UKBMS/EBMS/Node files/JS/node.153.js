//Remove Bumblebee and Dragonfly recording for Hungary, as Hungary uses attributes (such as Life Stage) not compatible with these taxon groups
jQuery(document).ready(function($) {
  var initialRowColour;
  setTimeout(function(){
    if ($('#species_grid_table_2').length) {
      $('.species_grid_title').has("h3:contains('Bumblebees')").next().remove();
      $('.species_grid_title').has("h3:contains('Bumblebees')").remove();
      $('.species_grid_controls_2').remove();
      $('#species_grid_table_2').remove();

      $('.species_grid_title').has("h3:contains('Dragonflies')").next().remove();
      $('.species_grid_title').has("h3:contains('Dragonflies')").remove();
      $('.species_grid_controls_3').remove();
      $('#species_grid_table_3').remove();
    }
  }, 1500);
  
  // Highlight row when the abundance is focussed
  $(document).on('focusin', '.count-input:not(.non-count-input)', function() {
    // Exclude Hungary whose grid is more complex
    if ($('.non-count-input').length === 0) {
      if (!initialRowColour) {
        initialRowColour = $(this).closest('tr').css("background-color");
      }
      $(this).closest('tr').css("background-color", "#FBF8E5");
    }
  });
  $(document).on('focusout', '.count-input:not(.non-count-input)', function() {
    if ($('.non-count-input').length  === 0 && initialRowColour) {
      $(this).closest('tr').css("background-color", initialRowColour);
    }
  });
});