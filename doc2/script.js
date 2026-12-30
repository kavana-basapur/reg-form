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

  var DEFAULT_VALUES = {
    fullName: 'Kavana P Basapur',
    dateOfBirth: '2006-05-10',
    gender: 'Female',
    nationality: 'Indian',
    email: 'kavanapbasapur@gmail.com',
    phone: '+91 98450 21478',
    streetAddress: '42 MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560038',
    country: 'India',
    applicationType: 'Undergraduate',
    program: 'B.S. in Computer Science',
    intakeTerm: 'Fall 2027',
    studyMode: 'Full-Time',
    previousInstitution: 'Pre-University College, Bengaluru',
    gpa: '89.5',
    skills: ['HTML & CSS', 'JavaScript', 'jQuery', 'PHP'],
    statementOfPurpose:
      'I am applying to strengthen my skills in web development, cloud deployment, and full-stack software engineering using HTML, CSS, JavaScript, jQuery, and PHP.'
  };

  function populatePrograms() {
    var selectedType = $('#applicationType').val();
    var list = PROGRAMS[selectedType] || [];
    var $select = $('#program').empty();
    $.each(list, function (_i, item) {
      $select.append($('<option>', { value: item, text: item }));
    });
  }

  function setSelectValueCaseInsensitive($select, value) {
    if (!value) return;
    var target = value.trim().toLowerCase();
    $select.find('option').each(function () {
      if ($(this).val().toLowerCase() === target) {
        $select.val($(this).val());
        return false;
      }
    });
  }

  function fillDefaults() {
    $('#fullName').val(DEFAULT_VALUES.fullName);
    $('#dateOfBirth').val(DEFAULT_VALUES.dateOfBirth);
    setSelectValueCaseInsensitive($('#gender'), DEFAULT_VALUES.gender);
    $('#nationality').val(DEFAULT_VALUES.nationality);
    $('#email').val(DEFAULT_VALUES.email);
    $('#phone').val(DEFAULT_VALUES.phone);
    $('#streetAddress').val(DEFAULT_VALUES.streetAddress);
    $('#city').val(DEFAULT_VALUES.city);
    $('#state').val(DEFAULT_VALUES.state);
    $('#postalCode').val(DEFAULT_VALUES.postalCode);
    $('#country').val(DEFAULT_VALUES.country);
    setSelectValueCaseInsensitive($('#applicationType'), DEFAULT_VALUES.applicationType);
    populatePrograms();
    setSelectValueCaseInsensitive($('#program'), DEFAULT_VALUES.program);
    setSelectValueCaseInsensitive($('#intakeTerm'), DEFAULT_VALUES.intakeTerm);
    setSelectValueCaseInsensitive($('#studyMode'), DEFAULT_VALUES.studyMode);
    $('#previousInstitution').val(DEFAULT_VALUES.previousInstitution);
    $('#gpa').val(DEFAULT_VALUES.gpa);
    $('#statementOfPurpose').val(DEFAULT_VALUES.statementOfPurpose);

    var defaultSkills = DEFAULT_VALUES.skills.map(function (s) {
      return s.toLowerCase();
    });
    $('input[name="skills[]"]').each(function () {
      if (defaultSkills.indexOf(String($(this).val()).toLowerCase()) !== -1) {
        $(this).prop('checked', true);
      }
    });
  }

  function populateFromQueryParams() {
    var params = new URLSearchParams(window.location.search);
    if (!params.toString()) return;

    var textMappings = [
      { keys: ['name', 'fullName'], selector: '#fullName' },
      { keys: ['dob', 'dateOfBirth'], selector: '#dateOfBirth' },
      { keys: ['nationality'], selector: '#nationality' },
      { keys: ['email'], selector: '#email' },
      { keys: ['phone'], selector: '#phone' },
      { keys: ['address', 'streetAddress'], selector: '#streetAddress' },
      { keys: ['city'], selector: '#city' },
      { keys: ['state'], selector: '#state' },
      { keys: ['postalCode', 'zip'], selector: '#postalCode' },
      { keys: ['country'], selector: '#country' },
      { keys: ['institution', 'previousInstitution'], selector: '#previousInstitution' },
      { keys: ['gpa'], selector: '#gpa' },
      { keys: ['statement', 'statementOfPurpose'], selector: '#statementOfPurpose' }
    ];

    $.each(textMappings, function (_i, mapping) {
      for (var k = 0; k < mapping.keys.length; k++) {
        var val = params.get(mapping.keys[k]);
        if (val !== null && val.trim() !== '') {
          $(mapping.selector).val(val.trim());
          break;
        }
      }
    });

    setSelectValueCaseInsensitive($('#gender'), params.get('gender'));

    var appType = params.get('applicationType') || params.get('type');
    if (appType) {
      setSelectValueCaseInsensitive($('#applicationType'), appType);
      populatePrograms();
    }

    setSelectValueCaseInsensitive($('#program'), params.get('program'));
    setSelectValueCaseInsensitive($('#intakeTerm'), params.get('intakeTerm') || params.get('intake'));
    setSelectValueCaseInsensitive($('#studyMode'), params.get('studyMode') || params.get('mode'));

    var skillsParam = params.get('skills');
    if (skillsParam) {
      var wanted = skillsParam.split(',').map(function (s) {
        return s.trim().toLowerCase();
      });
      $('input[name="skills[]"]').each(function () {
        var skillVal = String($(this).val()).toLowerCase();
        $(this).prop('checked', wanted.indexOf(skillVal) !== -1);
      });
    }
  }

  populatePrograms();
  fillDefaults();
  populateFromQueryParams();
  $('#charCount').text(($('#statementOfPurpose').val() || '').trim().length + ' characters');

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
  
