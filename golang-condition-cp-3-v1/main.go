package main

import "fmt"

func GetPredicate(math, science, english, indonesia int) string {

	var hasilAkhir = (math + science + english + indonesia) / 4
	fmt.Println(hasilAkhir)

	if hasilAkhir == 100{
		return "Sempurna"
	}else if hasilAkhir >=90{
		return "Sangat Baik"
	}else if hasilAkhir >= 80 {
		return "Baik"
	}else if hasilAkhir >= 70 {
		return "Cukup"
	}else if hasilAkhir >= 60 {
		return "Kurang"
	}else {
		return "Sangat kurang"
	}
	
}

// gunakan untuk melakukan debug
func main() {
	fmt.Println(GetPredicate(50, 80, 100, 60))
}
