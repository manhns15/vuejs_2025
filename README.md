# Git Commands - Các Câu Lệnh Git

## **Cấu hình Git**

```bash
# Cấu hình tên người dùng
git config --global user.name "Tên của bạn"

# Cấu hình email
git config --global user.email "email@example.com"

# Xem cấu hình hiện tại
git config --list

# Cấu hình editor mặc định
git config --global core.editor "code --wait"
```

## **Khởi tạo và Clone**

```bash
# Khởi tạo repository mới
git init

# Clone một repository
git clone <url>

# Clone một branch cụ thể
git clone -b <branch-name> <url>

# Clone với depth (lịch sử giới hạn)
git clone --depth 1 <url>
```

## **Làm việc với Changes**

```bash
# Xem trạng thái hiện tại
git status

# Xem trạng thái ngắn gọn
git status -s

# Thêm file vào staging area
git add <file-name>
git add .                    # Thêm tất cả files
git add *.js                 # Thêm tất cả file .js
git add -A                   # Thêm tất cả (bao gồm deleted files)

# Xóa file khỏi staging area
git reset <file-name>
git reset                    # Xóa tất cả khỏi staging

# Commit changes
git commit -m "Commit message"
git commit -am "Message"     # Add và commit cùng lúc (chỉ tracked files)

# Sửa commit cuối cùng
git commit --amend
git commit --amend -m "New message"
```

## **Branches - Nhánh**

```bash
# Liệt kê branches
git branch                   # Local branches
git branch -r                # Remote branches
git branch -a                # Tất cả branches (local + remote)

# Tạo branch mới
git branch <branch-name>

# Chuyển sang branch khác
git checkout <branch-name>
git switch <branch-name>     # Cách mới (Git 2.23+)

# Tạo và chuyển sang branch mới
git checkout -b <branch-name>
git switch -c <branch-name>  # Cách mới

# Đổi tên branch
git branch -m <old-name> <new-name>
git branch -m <new-name>     # Đổi tên branch hiện tại

# Xóa branch
git branch -d <branch-name>  # Xóa an toàn (đã merge)
git branch -D <branch-name>  # Xóa bắt buộc

# Xóa remote branch
git push origin --delete <branch-name>
```

## **Remote Repository**

```bash
# Xem remote repositories
git remote -v

# Thêm remote repository
git remote add origin <url>

# Đổi URL của remote
git remote set-url origin <new-url>

# Xóa remote
git remote remove <remote-name>

# Push lên remote
git push origin <branch-name>
git push -u origin <branch-name>  # Set upstream
git push --all                    # Push tất cả branches

# Pull từ remote
git pull origin <branch-name>
git pull                          # Pull branch hiện tại

# Fetch từ remote
git fetch origin
git fetch --all                   # Fetch tất cả remotes
```

## **Merge và Rebase**

```bash
# Merge branch vào branch hiện tại
git merge <branch-name>
git merge --no-ff <branch-name>   # Tạo merge commit

# Rebase branch hiện tại
git rebase <branch-name>
git rebase -i <branch-name>       # Interactive rebase

# Tiếp tục sau khi resolve conflicts
git rebase --continue

# Hủy merge/rebase
git merge --abort
git rebase --abort
```

## **Xem lịch sử - History**

```bash
# Xem lịch sử commit
git log
git log --oneline            # Hiển thị ngắn gọn
git log --graph              # Hiển thị dạng đồ thị
git log --all --graph --oneline  # Tất cả branches dạng đồ thị
git log -n 5                 # 5 commit gần nhất
git log --author="Tên"       # Commit của một tác giả

# Xem thay đổi
git diff                     # Changes chưa staged
git diff --staged            # Changes đã staged
git diff HEAD                # Tất cả changes
git diff <branch1> <branch2> # So sánh 2 branches
git diff <commit1> <commit2> # So sánh 2 commits

# Xem chi tiết một commit
git show <commit-hash>
```

## **Hoàn tác thay đổi - Undo Changes**

```bash
# Hoàn tác changes trong working directory
git checkout -- <file-name>
git restore <file-name>      # Cách mới (Git 2.23+)

# Hoàn tác staged changes
git restore --staged <file-name>

# Hoàn tác commit (giữ changes trong working directory)
git reset --soft HEAD~1

# Hoàn tác commit (giữ changes nhưng unstaged)
git reset --mixed HEAD~1
git reset HEAD~1             # Mặc định là --mixed

# Hoàn tác commit (xóa hết changes)
git reset --hard HEAD~1

# Revert một commit cụ thể (tạo commit mới)
git revert <commit-hash>

# Xóa tất cả changes chưa commit
git reset --hard HEAD
git clean -fd                # Xóa untracked files và directories
git clean -n                 # Xem sẽ xóa gì (dry run)
```

## **Stash - Lưu tạm thời**

```bash
# Lưu changes tạm thời
git stash
git stash save "message"
git stash push -m "message"  # Cách mới

# Stash bao gồm untracked files
git stash -u

# Xem danh sách stash
git stash list

# Xem nội dung stash
git stash show
git stash show -p            # Xem chi tiết

# Áp dụng stash gần nhất
git stash apply
git stash apply stash@{0}    # Áp dụng stash cụ thể
git stash pop                # Apply và xóa stash

# Xóa stash
git stash drop stash@{0}
git stash clear              # Xóa tất cả stash
```

## **Tags - Đánh dấu phiên bản**

```bash
# Tạo tag
git tag <tag-name>
git tag -a v1.0 -m "Version 1.0"  # Annotated tag

# Tạo tag cho commit cũ
git tag -a v1.0 <commit-hash> -m "Message"

# Liệt kê tags
git tag
git tag -l "v1.*"            # Tìm tags theo pattern

# Xem thông tin tag
git show <tag-name>

# Push tag lên remote
git push origin <tag-name>
git push origin --tags       # Push tất cả tags

# Xóa tag
git tag -d <tag-name>
git push origin :refs/tags/<tag-name>  # Xóa trên remote
git push origin --delete <tag-name>    # Cách khác
```

## **Các lệnh hữu ích khác**

```bash
# Xem ai thay đổi từng dòng code
git blame <file-name>
git blame -L 10,20 <file-name>  # Chỉ xem dòng 10-20

# Tìm kiếm trong code
git grep "search-term"
git grep -n "search-term"    # Hiển thị số dòng

# Lưu credentials
git config --global credential.helper cache
git config --global credential.helper 'cache --timeout=3600'

# Tạo alias
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.st status

# Xem kích thước repository
git count-objects -vH

# Cherry-pick (áp dụng một commit cụ thể)
git cherry-pick <commit-hash>

# Tạo archive
git archive --format=zip HEAD > project.zip
```

## **Gitignore**

```bash
# Tạo .gitignore
echo "node_modules/" >> .gitignore
echo ".env" >> .gitignore

# Xóa file đã tracked nhưng muốn ignore
git rm --cached <file-name>
git rm -r --cached <folder-name>
```

## **Giải quyết Conflicts**

```bash
# Khi có conflict sau merge/rebase
# 1. Xem files có conflict
git status

# 2. Mở file và sửa conflict (giữa <<<<<<< và >>>>>>>)

# 3. Sau khi sửa xong
git add <file-name>

# 4. Tiếp tục merge/rebase
git merge --continue
git rebase --continue

# Hoặc hủy bỏ
git merge --abort
git rebase --abort
```

## **Git Flow - Quy trình làm việc**

```bash
# Quy trình cơ bản
git checkout main
git pull origin main
git checkout -b feature/new-feature
# ... làm việc và commit ...
git push -u origin feature/new-feature
# ... tạo Pull Request trên GitHub/GitLab ...
# ... sau khi merge ...
git checkout main
git pull origin main
git branch -d feature/new-feature
```

## **Các lệnh nguy hiểm (Cẩn thận!)**

```bash
# Xóa tất cả changes (KHÔNG THỂ HOÀN TÁC)
git reset --hard HEAD
git clean -fd

# Force push (ghi đè lịch sử remote)
git push -f origin <branch-name>
git push --force-with-lease origin <branch-name>  # An toàn hơn

# Xóa branch đã merge
git branch -d <branch-name>

# Xóa branch chưa merge
git branch -D <branch-name>
```

## **Tips hữu ích**

1. **Commit thường xuyên** với message rõ ràng
2. **Pull trước khi push** để tránh conflicts
3. **Tạo branch mới** cho mỗi feature/bugfix
4. **Không commit** file nhạy cảm (.env, passwords)
5. **Sử dụng .gitignore** cho files không cần track
6. **Review code** trước khi commit
7. **Viết commit message** theo quy ước (Conventional Commits)

## **Commit Message Convention**

```bash
# Format
<type>(<scope>): <subject>

# Types
feat:     Tính năng mới
fix:      Sửa bug
docs:     Thay đổi documentation
style:    Format code (không ảnh hưởng logic)
refactor: Refactor code
test:     Thêm/sửa tests
chore:    Thay đổi build process, tools

# Ví dụ
git commit -m "feat(auth): add login functionality"
git commit -m "fix(api): resolve null pointer exception"
git commit -m "docs(readme): update installation guide"
```

---

**Lưu ý:** Thay `<placeholder>` bằng giá trị thực tế khi sử dụng các lệnh trên.
