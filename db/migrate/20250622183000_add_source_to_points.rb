# frozen_string_literal: true

class AddSourceToPoints < ActiveRecord::Migration[8.0]
  def change
    add_column :points, :source, :string
    add_index :points, :source
    add_index :points, [:user_id, :source]
  end
end
