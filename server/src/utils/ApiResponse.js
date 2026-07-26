export default class ApiResponse {
  constructor(statusCode, data, message) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.timestamp = new Date().toISOString();
  }

  static success(data, message = 'Success', statusCode = 200) {
    return new ApiResponse(statusCode, data, message);
  }

  static created(data, message = 'Created successfully') {
    return new ApiResponse(201, data, message);
  }

  static noContent(message = 'Deleted successfully') {
    return new ApiResponse(204, null, message);
  }

  static paginated(data, pagination, message = 'Success') {
    const response = new ApiResponse(200, data, message);
    response.pagination = pagination;
    return response;
  }
}
