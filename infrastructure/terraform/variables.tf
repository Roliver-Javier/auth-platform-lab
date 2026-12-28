variable "aws_region" {
  type    = string
  default = "us-east-1"
}

variable "aws_endpoint" {
  type    = string
  default = "http://localhost:4566"
}

variable "environment" {
  description = "Target deployment environment"
  type        = string

  validation {
    condition = contains(
      ["staging", "prod"],
      var.environment
    )

    error_message = "Environment must be staging or prod."
  }
}

variable "project_name" {
  type    = string
  default = "authlab"
}