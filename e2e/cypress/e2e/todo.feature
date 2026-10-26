Feature: Example To-Do App
  As a user
  I want to manage my to-do list
  So that I can keep track of my daily tasks

  Background:
    Given I open the to-do application

  Scenario: Displays two default todo items
    Then I should see 2 todo items
    And the first todo item should be "Pay electric bill"
    And the last todo item should be "Walk the dog"

  Scenario: Can add new todo items
    When I add a new todo item "Feed the cat"
    Then I should see 3 todo items
    And the last todo item should be "Feed the cat"

  Scenario: Can check off an item as completed
    When I mark "Pay electric bill" as completed
    Then "Pay electric bill" should be marked as completed

  Scenario: Can filter for uncompleted tasks
    Given I mark "Pay electric bill" as completed
    When I filter by "Active" tasks
    Then I should see 1 todo items
    And the first todo item should be "Walk the dog"
    And "Pay electric bill" should not exist

  Scenario: Can filter for completed tasks
    Given I mark "Pay electric bill" as completed
    When I filter by "Completed" tasks
    Then I should see 1 todo items
    And the first todo item should be "Pay electric bill"
    And "Walk the dog" should not exist

  Scenario: Can delete all completed tasks
    Given I mark "Pay electric bill" as completed
    When I click on "Clear completed"
    Then I should see 1 todo items
    And no todo item should equal "Pay electric bill"
    And "Clear completed" should not exist