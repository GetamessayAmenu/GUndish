#!/bin/bash

# Gundish API Test Script
# Run this to verify all endpoints are working

BASE_URL="http://localhost:3000/api"
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "🧪 Testing Gundish API..."
echo "================================"
echo ""

# Test 1: Root endpoint
echo "1️⃣  Testing root endpoint (GET /api)..."
RESPONSE=$(curl -s "$BASE_URL")
if echo "$RESPONSE" | grep -q "Gundish Fashion Marketplace API"; then
  echo -e "${GREEN}✅ Root endpoint works!${NC}"
  echo "   Response: $RESPONSE"
else
  echo -e "${RED}❌ Root endpoint failed${NC}"
fi
echo ""

# Test 2: Health check
echo "2️⃣  Testing health check (GET /api/health)..."
RESPONSE=$(curl -s "$BASE_URL/health")
if echo "$RESPONSE" | grep -q "ok"; then
  echo -e "${GREEN}✅ Health check works!${NC}"
  echo "   Response: $RESPONSE"
else
  echo -e "${RED}❌ Health check failed${NC}"
fi
echo ""

# Test 3: Register user
echo "3️⃣  Testing user registration (POST /api/auth/register)..."
EMAIL="test$(date +%s)@example.com"
RESPONSE=$(curl -s -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"Test123456\",\"displayName\":\"Test User\"}")

if echo "$RESPONSE" | grep -q "accessToken"; then
  echo -e "${GREEN}✅ Registration works!${NC}"
  TOKEN=$(echo "$RESPONSE" | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)
  echo "   Email: $EMAIL"
  echo "   Token received: ${TOKEN:0:20}..."
else
  echo -e "${RED}❌ Registration failed${NC}"
  echo "   Response: $RESPONSE"
fi
echo ""

# Test 4: Login
echo "4️⃣  Testing login (POST /api/auth/login)..."
RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"Test123456\"}")

if echo "$RESPONSE" | grep -q "accessToken"; then
  echo -e "${GREEN}✅ Login works!${NC}"
  TOKEN=$(echo "$RESPONSE" | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)
  echo "   Token received: ${TOKEN:0:20}..."
else
  echo -e "${RED}❌ Login failed${NC}"
  echo "   Response: $RESPONSE"
fi
echo ""

# Test 5: Get listings (public)
echo "5️⃣  Testing public listings (GET /api/listings)..."
RESPONSE=$(curl -s "$BASE_URL/listings")
if echo "$RESPONSE" | grep -q "items\|total"; then
  echo -e "${GREEN}✅ Listings endpoint works!${NC}"
  echo "   Response: $(echo "$RESPONSE" | head -c 100)..."
else
  echo -e "${YELLOW}⚠️  Listings endpoint returned: $RESPONSE${NC}"
fi
echo ""

# Test 6: Get current user (requires auth)
if [ ! -z "$TOKEN" ]; then
  echo "6️⃣  Testing authenticated endpoint (GET /api/users/me)..."
  RESPONSE=$(curl -s "$BASE_URL/users/me" \
    -H "Authorization: Bearer $TOKEN")
  
  if echo "$RESPONSE" | grep -q "email\|id"; then
    echo -e "${GREEN}✅ Authenticated endpoint works!${NC}"
    echo "   Response: $(echo "$RESPONSE" | head -c 150)..."
  else
    echo -e "${RED}❌ Authenticated endpoint failed${NC}"
    echo "   Response: $RESPONSE"
  fi
else
  echo -e "${YELLOW}⚠️  Skipping auth test (no token)${NC}"
fi
echo ""

# Test 7: Events endpoint
echo "7️⃣  Testing events endpoint (POST /api/events)..."
RESPONSE=$(curl -s -X POST "$BASE_URL/events" \
  -H "Content-Type: application/json" \
  -d '{"eventType":"search","payload":{"q":"dress"}}')

if echo "$RESPONSE" | grep -q "id\|eventType"; then
  echo -e "${GREEN}✅ Events endpoint works!${NC}"
  echo "   Response: $(echo "$RESPONSE" | head -c 100)..."
else
  echo -e "${YELLOW}⚠️  Events endpoint returned: $RESPONSE${NC}"
fi
echo ""

echo "================================"
echo -e "${GREEN}✅ Testing complete!${NC}"
echo ""
echo "📝 Next steps:"
echo "   1. Check the responses above"
echo "   2. Try creating a listing (requires SELLER role)"
echo "   3. Check README.md for full API documentation"
