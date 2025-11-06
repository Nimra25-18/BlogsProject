import React from "react";
import Blogs from "./blogs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function BlogData() {
  return (
    <div className="min-h-screen bg-[orange] ">
      <div className="pl-10 pt-[50px]">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Blog</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Blog</DialogTitle>
            </DialogHeader>

            {/* Put your form fields here */}
            <div className="flex flex-col gap-3">
              <DialogTitle>Title</DialogTitle>
              <input className="border p-2 rounded" placeholder="Enter Title" />
              <DialogTitle>Descrption</DialogTitle>
              <textarea
                className="border p-2 rounded"
                placeholder="Enter Description"
              ></textarea>

              <Button className="mt-2">Add</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-4 ">
        <Blogs
          name={"Blog 1"}
          text={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...."
          }
          button={
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-black border border-black hover:bg-[#e7e3e3]">
                  Edit
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Blog?</DialogTitle>
                </DialogHeader>

                {/* Put your form fields here */}
                <div className="flex flex-col gap-3">
                  <DialogTitle>Title</DialogTitle>
                  <input
                    className="border p-2 rounded"
                    placeholder="Enter Title"
                  />
                  <DialogTitle>Descrption</DialogTitle>
                  <textarea
                    className="border p-2 rounded"
                    placeholder="Enter Description"
                  ></textarea>

                  <Button className="mt-2">Update</Button>
                </div>
              </DialogContent>
            </Dialog>
          }
          ondelete={
            <AlertDialog>
              <AlertDialogTrigger>
                <Button className="bg-[#f85353]  hover:bg-[#f59696] hover:text-black">
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Localhost:3000 says</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this Blog?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction className="bg-blue-800 text-white border border-blue-600 hover:bg-white hover:text-blue-700">
                    Continue
                  </AlertDialogAction>
                  <AlertDialogCancel className="bg-white text-blue-900 border border-blue-600  ">
                    Cancel
                  </AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          }
        />

        <Blogs
          name={"Blog 2"}
          text={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...."
          }
          button={
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-black border border-black hover:bg-[#e7e3e3]">
                  Edit
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Blog?</DialogTitle>
                </DialogHeader>

                {/* Put your form fields here */}
                <div className="flex flex-col gap-3">
                  <DialogTitle>Title</DialogTitle>
                  <input
                    className="border p-2 rounded"
                    placeholder="Enter Title"
                  />
                  <DialogTitle>Descrption</DialogTitle>
                  <textarea
                    className="border p-2 rounded"
                    placeholder="Enter Description"
                  ></textarea>

                  <Button className="mt-2">Update</Button>
                </div>
              </DialogContent>
            </Dialog>
          }
          ondelete={
            <AlertDialog>
              <AlertDialogTrigger>
                <Button className="bg-[#f85353]  hover:bg-[#f59696] hover:text-black">
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Localhost:3000 says</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this Blog?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction className="bg-blue-800 text-white border border-blue-600 hover:bg-white hover:text-blue-700">
                    Continue
                  </AlertDialogAction>
                  <AlertDialogCancel className="bg-white text-blue-900 border border-blue-600  ">
                    Cancel
                  </AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          }
        />

        <Blogs
          name={"Blog 3"}
          text={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.... "
          }
          button={
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-black border border-black hover:bg-[#e7e3e3]">
                  Edit
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Blog?</DialogTitle>
                </DialogHeader>

                {/* Put your form fields here */}
                <div className="flex flex-col gap-3">
                  <DialogTitle>Title</DialogTitle>
                  <input
                    className="border p-2 rounded"
                    placeholder="Enter Title"
                  />
                  <DialogTitle>Descrption</DialogTitle>
                  <textarea
                    className="border p-2 rounded"
                    placeholder="Enter Description"
                  ></textarea>

                  <Button className="mt-2">Update</Button>
                </div>
              </DialogContent>
            </Dialog>
          }
          ondelete={
            <AlertDialog>
              <AlertDialogTrigger>
                <Button className="bg-[#f85353]  hover:bg-[#f59696] hover:text-black">
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Localhost:3000 says</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this Blog?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction className="bg-blue-800 text-white border border-blue-600 hover:bg-white hover:text-blue-700">
                    Continue
                  </AlertDialogAction>
                  <AlertDialogCancel className="bg-white text-blue-900 border border-blue-600  ">
                    Cancel
                  </AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          }
        />

        <Blogs
          name={"Blog 4"}
          text={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua... "
          }
          button={
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-black border border-black hover:bg-[#e7e3e3]">
                  Edit
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Blog?</DialogTitle>
                </DialogHeader>

                {/* Put your form fields here */}
                <div className="flex flex-col gap-3">
                  <DialogTitle>Title</DialogTitle>
                  <input
                    className="border p-2 rounded"
                    placeholder="Enter Title"
                  />
                  <DialogTitle>Descrption</DialogTitle>
                  <textarea
                    className="border p-2 rounded"
                    placeholder="Enter Description"
                  ></textarea>

                  <Button className="mt-2">Update</Button>
                </div>
              </DialogContent>
            </Dialog>
          }
          ondelete={
            <AlertDialog>
              <AlertDialogTrigger>
                <Button className="bg-[#f85353]  hover:bg-[#f59696] hover:text-black">
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Localhost:3000 says</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this Blog?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction className="bg-blue-800 text-white border border-blue-600 hover:bg-white hover:text-blue-700">
                    Continue
                  </AlertDialogAction>
                  <AlertDialogCancel className="bg-white text-blue-900 border border-blue-600  ">
                    Cancel
                  </AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          }
        />

        <Blogs
          name={"Blog 5"}
          text={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua... "
          }
          button={
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-black border border-black hover:bg-[#e7e3e3]">
                  Edit
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Blog?</DialogTitle>
                </DialogHeader>

                {/* Put your form fields here */}
                <div className="flex flex-col gap-3">
                  <DialogTitle>Title</DialogTitle>
                  <input
                    className="border p-2 rounded"
                    placeholder="Enter Title"
                  />
                  <DialogTitle>Descrption</DialogTitle>
                  <textarea
                    className="border p-2 rounded"
                    placeholder="Enter Description"
                  ></textarea>

                  <Button className="mt-2">Update</Button>
                </div>
              </DialogContent>
            </Dialog>
          }
          ondelete={
            <AlertDialog>
              <AlertDialogTrigger>
                <Button className="bg-[#f85353]  hover:bg-[#f59696] hover:text-black">
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Localhost:3000 says</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this Blog?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction className="bg-blue-800 text-white border border-blue-600 hover:bg-white hover:text-blue-700">
                    Continue
                  </AlertDialogAction>
                  <AlertDialogCancel className="bg-white text-blue-900 border border-blue-600  ">
                    Cancel
                  </AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          }
        />
      </div>
    </div>
  );
}

export default BlogData;
