package main

import "fmt"

func TicketPlayground(height, age int) int {
	if age < 5 {
		return -1
	}

	if age > 12 {
		return 100000
	}

	price := 10000

	if age >= 5 && age <= 7 {
		if height > 120 {
			price = 15000
		}
		if height > 135 {
			price = 25000
		}
		if height > 150 {
			price = 40000
		}
		if height > 160 {
			price = 60000
		}
	} else if age >= 8 && age <= 9 {
		if height > 120 && height <= 135 {
			price = 25000
		} else if height > 135 {
			price = 25000
		}
		if height > 150 {
			price = 40000
		}
		if height > 160 {
			price = 60000
		}
	} else if age >= 10 && age <= 11 {
		if height > 120 && height <= 135 {
			price = 40000
		} else if height > 135 {
			price = 40000
		}
		if height > 150 {
			price = 40000
		}
		if height > 160 {
			price = 60000
		}
	} else if age == 12 {
		if height > 120 {
			price = 60000
		}
		if height > 135 {
			price = 60000
		}
		if height > 150 {
			price = 60000
		}
		if height > 160 {
			price = 60000
		}
	}

	return price
}

func main() {
	fmt.Println(TicketPlayground(160, 11)) // Cek hasil sesuai test case
}
