resource "aws_s3_bucket" "frontend" {
  bucket = "${var.project_name}-login-host-${var.environment}"

  tags = {
    Project     = var.project_name
    Environment = var.environment
    ManagedBy   = "Terraform"
    Application = "login-host"
  }
}