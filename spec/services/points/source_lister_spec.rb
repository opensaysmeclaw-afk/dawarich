# frozen_string_literal: true

require "rails_helper"

RSpec.describe Points::SourceLister, type: :service do
  let(:user) { create(:user) }

  it "returns distinct non-blank sources for the user's points" do
    create(:point, user: user, source: "owntracks")
    create(:point, user: user, source: "overland")
    create(:point, user: user, source: "owntracks")
    create(:point, user: user, source: nil)
    create(:point, user: create(:user), source: "other")

    expect(described_class.new(user).call).to eq(["overland", "owntracks"])
  end

  it "returns empty array when user has no sourced points" do
    expect(described_class.new(user).call).to eq([])
  end
end
