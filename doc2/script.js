$(document).ready(function () {
  var PROGRAMS = {
    Undergraduate: [
      'B.S. in Computer Science',
      'B.S. in Data Science & Analytics',
      'B.Des. in Interaction Design',
      'B.A. in Economics & Public Policy'
    ],
    Postgraduate: [
      'M.S. in Software Engineering',
      'M.S. in Artificial Intelligence',
      'M.Des. in Digital Product Architecture'
    ],
    'Certificate & Workshop': [
      'Full-Stack Web Engineering (HTML, JS & PHP)',
      'Applied Database Systems & Cloud Deployment'
    ],
    'Research Fellowship': [
      'Distributed Cloud Systems Lab',
      'Civic Data & Sustainability Group'
    ]
  };

  function populatePrograms() {
    var selectedType = $('#applicationType').val();
    var list = PROGRAMS[selectedType] || [];
    var $select = $('#program').empty();
    $.each(list, function (_i, item) {
      $select.append($('<option>', { value: item, text: item }));
    });
  }

  populatePrograms();
  $('#applicationType').on('change', populatePrograms);

  $('#statementOfPurpose').on('input', function () {
    var len = $(this).val().trim().length;
    $('#charCount').text(len + ' characters');
  });

  function clearErrors() {
    $('.error-msg').text('');
    $('.invalid').removeClass('invalid');
    $('#formAlert').addClass('hidden').text('');
  }

  function showError(field, msg) {
    $('[data-error="' + field + '"]').text(msg);
    $('#' + field).addClass('invalid');
  }

  function validateForm() {
    clearErrors();
    var valid = true;

    if ($('#fullName').val().trim().length < 2) {
      showError('fullName', 'Enter your full legal name.');
      valid = false;
    }
    if (!$('#dateOfBirth').val()) {
      showError('dateOfBirth', 'Select your date of birth.');
      valid = false;
    }
    if (!$('#gender').val()) {
      showError('gender', 'Select a gender option.');
      valid = false;
    }
    if ($('#nationality').val().trim().length < 2) {
      showError('nationality', 'Enter your nationality.');
      valid = false;
    }
    var email = $('#email').val().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      showError('email', 'Enter a valid email address.');
      valid = false;
    }
    if ($('#phone').val().replace(/\D/g, '').length < 7) {
      showError('phone', 'Enter a valid phone number.');
      valid = false;
    }
    if ($('#streetAddress').val().trim().length < 4) {
      showError('streetAddress', 'Enter your street address.');
      valid = false;
    }
    if ($('#city').val().trim().length < 2) {
      showError('city', 'Enter your city.');
      valid = false;
    }
    if ($('#state').val().trim().length < 2) {
      showError('state', 'Enter your state or province.');
      valid = false;
    }
    if ($('#postalCode').val().trim().length < 3) {
      showError('postalCode', 'Enter a valid postal code.');
      valid = false;
    }
    if ($('#country').val().trim().length < 2) {
      showError('country', 'Enter your country.');
      valid = false;
    }
    if ($('#previousInstitution').val().trim().length < 2) {
      showError('previousInstitution', 'Enter your previous institution.');
      valid = false;
    }
    var gpa = parseFloat($('#gpa').val());
    if (isNaN(gpa) || gpa < 0 || gpa > 100) {
      showError('gpa', 'Enter a valid GPA or percentage (0-100).');
      valid = false;
    }
    if ($('#statementOfPurpose').val().trim().length < 40) {
      showError('statementOfPurpose', 'Write at least 40 characters.');
      valid = false;
    }
    if (!$('#declaration').is(':checked')) {
      showError('declaration', 'Confirm the declaration before submitting.');
      valid = false;
    }

    if (!valid) {
      $('#formAlert').removeClass('hidden').text('Please review the highlighted fields before submitting.');
      var $first = $('.invalid').first();
      if ($first.length) $first.focus();
    }
    return valid;
  }

  $('#registrationForm').on('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    var $btn = $('#submitBtn').prop('disabled', true).text('Submitting...');
    $.ajax({
      url: 'submit.php',
      method: 'POST',
      data: $(this).serialize() + '&ajax=1',
      success: function (htmlResponse) {
        $('#registrationForm').addClass('hidden');
        $('#resultContainer').html(htmlResponse).removeClass('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      error: function () {
        $('#formAlert').removeClass('hidden').text('Unable to submit right now. Ensure submit.php is running on a PHP server.');
      },
      complete: function () {
        $btn.prop('disabled', false).text('Submit Application');
      }
    });
  });

  $(document).on('click', '#editAgainBtn', function () {
    $('#resultContainer').addClass('hidden').empty();
    $('#registrationForm').removeClass('hidden');
  });
});
