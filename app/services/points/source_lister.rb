# frozen_string_literal: true

module Points
  # Lists distinct non-null sources for a user's points.
  # Used by the map UI to populate the "Data Sources" filter toggles.
  class SourceLister
    def initialize(user)
      @user = user
    end

    def call
      @user.points
           .where.not(source: [nil, ""])
           .distinct
           .pluck(:source)
           .sort
    end
  end
end
