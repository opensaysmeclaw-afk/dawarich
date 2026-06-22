# frozen_string_literal: true

class Api::V1::Points::SourcesController < ApiController
  def index
    sources = Points::SourceLister.new(current_api_user).call
    render json: { sources: sources }
  end
end
