jQuery(document).ready(function($) {
  // The page starts with 3 rows by default (indexes 0, 1, 2), so initially save 2 as the index of the last added row
  // (note the index always increments even when previous rows get removed.)
  var rowIdx = 2;
  const urlParamsString = window.location.search;
  const urlParams = new URLSearchParams(urlParamsString);
  // As the project pages will have already been selected, don't do anything if editing existing project
  // (group_id is present in URL when editing)
  if (!urlParams.get('group_id')) {
    $('#ctrl-wrap-group-title').before(
      '<div id="ctrl-wrap-survey-methods" class="form-group ctrl-wrap"><label for="survey-methods">Survey method:</label>&nbsp;' +
      '<select name="survey-methods" id="survey-methods">' +
      '<option value="">&lt;please select&gt;</option>' +
      '<option value="15-min-count">15-min count</option>' +
      '<option value="moth-trapping">Moth-trapping</option>' +
      '</select>' +
      '<div class="helpText">Please select a survey method for the project (this changes the default selection of pages for the project below).</div></div>'
    );


    $('#survey-methods').on('change', function() {
      // Always start from scratch to make things easier
      resets_rows_to_zero(rowIdx);
      if (jQuery(this).val() == '15-min-count') {
        jQuery('.add-btn').click();
        rowIdx++;
      	jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="enter-app-timed-count:Edit app timed count"]').prop('selected', true);  
      	jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Edit app timed count'); 
      	jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"] option[value="f:Available only to group members"]').prop('selected', true);
    
        jQuery('.add-btn').click();
        rowIdx++;
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="projects/sites:Manage project sites"]').prop('selected', true);  
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Manage project sites'); 
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"]').val('t:Available only to group admins');
    
        jQuery('.add-btn').click();
        rowIdx++;
      	jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="projects/potential-sites:Project potential sites"]').prop('selected', true);  
      	jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Project potential sites'); 
      	jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"] option[value="t:Available only to group admins"]').prop('selected', true);
    
        jQuery('.add-btn').click();
        rowIdx++;
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="projects/downloads:Project downloads"]').prop('selected', true);  
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Project downloads'); 
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"]').val('t:Available only to group admins');
      }
      if (jQuery(this).val() == 'moth-trapping') {
        jQuery('.add-btn').click();
        rowIdx++;
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="enter-project-moth-trap-records:Moth Trapping - Enter a list of records from a trap"]').prop('selected', true);  
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Moth Trapping - Enter a list of records from a trap'); 
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"]').val('f:Available only to group members');
      
        jQuery('.add-btn').click();
        rowIdx++;
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="moth-trapping-project-my-data:Moth Trapping - my data"]').prop('selected', true);  
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Moth Trapping - my data'); 
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"]').val('f:Available only to group members');
      
        jQuery('.add-btn').click();
        rowIdx++;
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="my-moth-trapping-project-sites:Moth Trapping - my moth trapping sites"]').prop('selected', true);  
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Moth Trapping - my moth trapping sites'); 
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"]').val('t:Available only to group admins');
      
        jQuery('.add-btn').click();
        rowIdx++;
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:0"] option[value="projects/downloads:Project downloads"]').prop('selected', true);  
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:1"]').val('Project downloads'); 
        jQuery('[name="groupComplex\\:pages\\:\\:' + rowIdx + '\\:2"]').val('t:Available only to group admins');

      }
      /*if (jQuery(this).val() == 'transects') {

      }*/

    });
  
    // Start from scratch, remove all existing rows from the grid
    function resets_rows_to_zero(rowIdx) {
      for (var idx = 0; idx < rowIdx+1; idx++) {
        jQuery('[name="groupComplex\\:pages\\:\\:' + idx + '\\:0"]').closest('tr').remove(); 
      }
    }
  }
});