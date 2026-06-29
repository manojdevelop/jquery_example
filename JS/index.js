$(document).ready(function() {
  console.log('jQuery ready handler started');

  var status = $('#status');
  var greeting = $('#greeting');
  var demoBox = $('.demo-box');
  var itemList = $('#item-list');
  var htmlResult = $('#html-result');

  status.text('jQuery is ready!');
  greeting.text('Hello from jQuery!');
  htmlResult.text('Greeting HTML will appear here when you click Show HTML.');

  $('#change-text').on('click', function() {
    greeting.text('You clicked the button and updated this text.');
    status.text('Text changed using .text()');
    console.log('change-text clicked');
  });

  $('#show-html').on('click', function() {
    var html = greeting.html();
    htmlResult.text('Greeting HTML: ' + html);
    status.text('Retrieved HTML with .html()');
    console.log('show-html clicked, html=', html);
  });

  $('#click-me').on('click', function() {
    status.text('Button clicked. Event handler fired!');
    $(this).text('Clicked!');
  });

  $('#name-input').on('input', function() {
    var name = $(this).val().trim();
    $('#typed-name').text(name ? 'Hello, ' + name + '!' : 'Your name will appear here.');
  });

  $('#hide-box').on('click', function() {
    demoBox.hide(400, function() {
      status.text('Box hidden with .hide()');
      console.log('hide-box clicked, box hidden');
    });
  });

  $('#show-box').on('click', function() {
    demoBox.show(400, function() {
      status.text('Box shown with .show()');
      console.log('show-box clicked, box shown');
    });
  });

  $('#toggle-box').on('click', function() {
    demoBox.toggle(400, function() {
      status.text('Box toggled with .toggle()');
      console.log('toggle-box clicked, box toggled');
    });
  });

  $('#fade-box').on('click', function() {
    demoBox.fadeToggle(400, function() {
      status.text('Box faded with .fadeToggle()');
      console.log('fade-box clicked, box faded');
    });
  });

  $('#slide-box').on('click', function() {
    demoBox.slideToggle(400, function() {
      status.text('Box slid with .slideToggle()');
      console.log('slide-box clicked, box slid');
    });
  });

  $('#add-item').on('click', function() {
    itemList.append('<li>Item added at ' + new Date().toLocaleTimeString() + '</li>');
    status.text('Appended an item with .append()');
    console.log('add-item clicked, item appended');
  });

  $('#highlight-items').on('click', function() {
    itemList.children('li').toggleClass('highlight');
    status.text('Toggled highlight using .toggleClass()');
    console.log('highlight-items clicked, items highlighted');
  });
});
