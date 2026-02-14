Feature: Sample Scenarios

  @smoke
  Scenario: User visits the homepage
    Given the user is on the homepage
    When the user clicks on the "Learn More" button
    Then the user should be redirected to the "About Us" page
  
  @smoke
  Scenario: User logs in successfully
    Given the user is on the login page
    When the user enters valid credentials
    And the user clicks on the "Login" button
  
  @smoke
  Scenario: User fails to log in
    Given the user is on the login page
    When the user enters invalid credentials
    And the user clicks on the "Login" button
    Then the user should see an error message