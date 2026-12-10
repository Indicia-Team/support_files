(function ($) {
  $(document).ready(function() {
    $('#dynamic-taxon_list_filter option[value=""]').text("<all>");
    $('#dynamic-country_region_ttl_attr_id option[value=""]').text("<all>");
    $('#dynamic-species_presence_filter option[value=""]').text("<all>");
    $('#dynamic-day_active_moths option[value=""]').text("<all>");
    $('#dynamic-common_names_language option[value=""]').text("<none>");
    $('#ctrl-wrap-dynamic-country_region_ttl_attr_id')
    .append('<div class="helpText">Please note that the Continent/country/region filter currently only applies to butterflies.</div>');
    show_hide_day_active_moths_checkbox();
    show_hide_country_region_drop_down();
  });
  $('#dynamic-taxon_list_filter').change(function() {
    show_hide_day_active_moths_checkbox();
    show_hide_country_region_drop_down();
  });
  
  function show_hide_day_active_moths_checkbox() {
    if ($('#dynamic-taxon_list_filter').val() === '260') {
      // Show day-active checkbox for moths
      $('#ctrl-wrap-dynamic-day_active_moths').show();
    } else {
      // Otherwise hide and remove the day-active restriction
      $('#ctrl-wrap-dynamic-day_active_moths').hide();
      $('#dynamic-day_active_moths').val('');
    }
  }
  
  // Hide country/region/presence drop-downs unless butterflies list
  function show_hide_country_region_drop_down() {
    if ($('#dynamic-taxon_list_filter').val() === '251' ||
        $('#dynamic-taxon_list_filter').val() === '') {
      // Show country/presence drop-downs for butterflies
      $('#ctrl-wrap-dynamic-country_region_ttl_attr_id').show();
      $('#ctrl-wrap-dynamic-species_presence_filter').show();
    } else {
	  // Otherwise hide and set to no country restriction
      $('#ctrl-wrap-dynamic-country_region_ttl_attr_id').hide();
      $('#dynamic-country_region_ttl_attr_id').val('');
      $('#ctrl-wrap-dynamic-species_presence_filter').hide();
      $('#dynamic-species_presence_filter').val('');
    }
  }
}) (jQuery);