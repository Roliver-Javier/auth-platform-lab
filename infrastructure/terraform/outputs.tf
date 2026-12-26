output "frontend_bucket_name" {
  description = "S3 bucket for frontend artifacts"
  value       = aws_s3_bucket.frontend.bucket
}

output "frontend_bucket_arn" {
  value = aws_s3_bucket.frontend.arn
}