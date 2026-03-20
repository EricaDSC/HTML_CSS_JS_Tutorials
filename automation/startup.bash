#!/bin/bash

# ============================
#  COLOR DEFINITIONS
# ============================
RED="\033[0;31m"
GREEN="\033[0;32m"
YELLOW="\033[1;33m"
BLUE="\033[0;34m"
CYAN="\033[0;36m"
MAGENTA="\033[0;35m"
RESET="\033[0m"

# ============================
#  RAINBOW PIXEL-ART CAT ANIMATION
# ============================
cat_loading() {
    frames=(
" /\_/\  
( o.o ) 
 > ^ <  "
" /\_/\  
( •.• ) 
 > ^ <  "
" /\_/\  
( =.= ) 
 > ^ <  "
" /\_/\  
( •.• ) 
 > ^ <  "
    )

    colors=(
        "\033[31m" # red
        "\033[33m" # yellow
        "\033[32m" # green
        "\033[36m" # cyan
        "\033[34m" # blue
        "\033[35m" # magenta
    )

    for i in {1..24}; do
        frame="${frames[$((i % ${#frames[@]}))]}"
        color="${colors[$((i % ${#colors[@]}))]}"
        printf "\r${color}%s${RESET}" "$frame"
        sleep 0.12
        printf "\r\033[3A"  # move cursor up 3 lines to redraw cat
    done

    printf "\r${GREEN}✓ Done!${RESET}\n"
}

# ============================
#  SAFE DIRECTORY CHANGE
# ============================
safe_cd() {
    if ! cd "$1" 2>/dev/null; then
        echo -e "${RED}Error:${RESET} Could not enter directory: $1"
        exit 1
    fi
}

# ============================
#  SAFE GIT BRANCH CHECKOUT
# ============================
safe_git_checkout() {
    local branch="$1"

    if git rev-parse --verify "$branch" >/dev/null 2>&1; then
        echo -e "${YELLOW}Branch exists. Switching to $branch...${RESET}"
        git checkout "$branch" || {
            echo -e "${RED}Failed to checkout existing branch.${RESET}"
            exit 1
        }
        return
    fi

    git checkout -b "$branch" || {
        echo -e "${RED}Failed to create branch $branch.${RESET}"
        exit 1
    }
}


# ============================
#  MAIN SCRIPT LOGIC
# ============================
printf "${YELLOW}New project (y/n)? ${RESET}"
read answer

[[ "$answer" =~ ^[Yy]$ ]] || { echo -e "${RED}No${RESET}"; exit; }

printf "${CYAN}[u]demy or [s]cratchpad? ${RESET}"
read folder_type

case "$folder_type" in
    [Uu])
        udemy="/Users/ericadasilvacorreia/Desktop/Tutorials_Code/Python_Tutorials/Udemy_100_Days_Python"
        safe_cd "$udemy"
        conda deactivate && source udemycourse/bin/activate 
        
        printf "${YELLOW}New branch (y/n)? ${RESET}"
        read answer

        if [[ "$answer" =~ ^[Yy]$ ]]; then
            printf "${BLUE}Lesson number: ${RESET}"
            read lesson

            echo -e "${CYAN}Preparing git branch...${RESET}"
            cat_loading
            safe_git_checkout "erica/lesson$lesson"
            pip freeze > requirements.txt

            lesson_dir="$udemy/Lesson_$lesson"

            if [[ -d "$lesson_dir" ]]; then
                echo -e "${YELLOW}Directory already exists. Using it.${RESET}"
            else
                mkdir "$lesson_dir" || {
                    echo -e "${RED}Failed to create lesson directory.${RESET}"
                    exit 1
                }
                touch "$lesson_dir/main.py"
                safe_cd "$lesson_dir" 
            fi

            safe_cd "$lesson_dir"
        fi
        ;;

    [Ss])
        scratch="/Users/ericadasilvacorreia/Desktop/Tutorials_Code/Python_Tutorials/Scratchpad"
        safe_cd "$scratch"
        pip freeze > requirements.txt
        
        echo -e "${GREEN}Moved to Scratchpad.${RESET}"
        ;;

    *)
        echo -e "${RED}Invalid option${RESET}"
        ;;
esac
